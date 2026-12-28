"""Room fan and ducted fans: 5 speeds + automatic."""

from __future__ import annotations

import math
from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.fan import (
    FanEntity,
    FanEntityDescription,
    FanEntityFeature,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util.percentage import (
    percentage_to_ranged_value,
    ranged_value_to_percentage,
)

from .coordinator import MaestroConfigEntry, MaestroCoordinator
from .entity import MaestroEntity
from .protocol import MaestroState, cmd_ducted_fan_1, cmd_ducted_fan_2, cmd_fan

PRESET_AUTO = "auto"
FAN_AUTO = 6
SPEED_RANGE = (1, 5)

PARALLEL_UPDATES = 0


@dataclass(frozen=True, kw_only=True)
class MaestroFanDescription(FanEntityDescription):
    value_fn: Callable[[MaestroState], int | None]
    command_fn: Callable[[int], str]
    # Only some stoves have it, and the frame does not say which: 0 is both
    # "off" and "not fitted".
    optional: bool = False


FANS: tuple[MaestroFanDescription, ...] = (
    MaestroFanDescription(
        key="room_fan", translation_key="room_fan", value_fn=lambda s: s.fan, command_fn=cmd_fan
    ),
    MaestroFanDescription(
        key="ducted_fan_1",
        translation_key="ducted_fan_1",
        value_fn=lambda s: s.ducted_fan_1,
        command_fn=cmd_ducted_fan_1,
        optional=True,
    ),
    MaestroFanDescription(
        key="ducted_fan_2",
        translation_key="ducted_fan_2",
        value_fn=lambda s: s.ducted_fan_2,
        command_fn=cmd_ducted_fan_2,
        optional=True,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: MaestroConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    async_add_entities(MaestroFan(entry.runtime_data, d) for d in FANS)


class MaestroFan(MaestroEntity, FanEntity):
    """One of the stove's fans."""

    entity_description: MaestroFanDescription
    _attr_speed_count = 5
    _attr_preset_modes = [PRESET_AUTO]
    _attr_supported_features = (
        FanEntityFeature.SET_SPEED
        | FanEntityFeature.PRESET_MODE
        | FanEntityFeature.TURN_ON
        | FanEntityFeature.TURN_OFF
    )

    def __init__(self, coordinator: MaestroCoordinator, description: MaestroFanDescription) -> None:
        super().__init__(coordinator, description.key)
        self.entity_description = description
        # Applies to the first registration only; the user's choice is kept afterwards.
        self._attr_entity_registry_enabled_default = not description.optional or bool(self._speed)

    @property
    def _speed(self) -> int | None:
        return self.entity_description.value_fn(self.state_data)

    @property
    def is_on(self) -> bool | None:
        fan = self._speed
        return None if fan is None else fan != 0

    @property
    def percentage(self) -> int | None:
        fan = self._speed
        if fan is None or fan == FAN_AUTO:
            return None
        if fan == 0:
            return 0
        return ranged_value_to_percentage(SPEED_RANGE, min(fan, 5))

    @property
    def preset_mode(self) -> str | None:
        return PRESET_AUTO if self._speed == FAN_AUTO else None

    async def async_set_percentage(self, percentage: int) -> None:
        if percentage == 0:
            await self.async_turn_off()
            return
        speed = math.ceil(percentage_to_ranged_value(SPEED_RANGE, percentage))
        await self._send(self.entity_description.command_fn(speed))

    async def async_set_preset_mode(self, preset_mode: str) -> None:
        await self._send(self.entity_description.command_fn(FAN_AUTO))

    async def async_turn_on(
        self, percentage: int | None = None, preset_mode: str | None = None, **kwargs: Any
    ) -> None:
        if preset_mode is not None:
            await self.async_set_preset_mode(preset_mode)
        elif percentage is not None:
            await self.async_set_percentage(percentage)
        else:
            await self._send(self.entity_description.command_fn(FAN_AUTO))

    async def async_turn_off(self, **kwargs: Any) -> None:
        await self._send(self.entity_description.command_fn(0))
