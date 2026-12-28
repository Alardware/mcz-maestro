<p align="center"><img src="docs/emblem.png" width="112" alt=""></p>

# MCZ Maestro (cloud) pour Home Assistant

[![CI](https://github.com/Alardware/mcz-maestro/actions/workflows/validate.yml/badge.svg)](https://github.com/Alardware/mcz-maestro/actions)
[![HACS](https://img.shields.io/badge/HACS-dépôt%20personnalisé-41bdf5)](https://hacs.xyz/docs/faq/custom_repositories/)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-soutenir%20le%20projet-ff5f5f?logo=ko-fi&logoColor=white)](https://ko-fi.com/alardware)

*English version: [README.md](README.md)*

Intégration Home Assistant pour les poêles à granulés MCZ équipés du module **Maestro
première génération** : ceux qu'on pilote avec l'ancienne appli « MCZ Maestro », appairée par
**numéro de série + adresse MAC remote**.

> Les poêles liés à un **compte** dans la nouvelle appli MCZ (Maestro+) relèvent d'une autre
> intégration : [Robbe-B/maestro_mcz](https://github.com/Robbe-B/maestro_mcz).

- Passe par le cloud MCZ, comme l'appli : rien à câbler, fonctionne partout.
- Aucune dépendance Python externe.
- Mises à jour en direct (connexion permanente) + rafraîchissement toutes les 30 s.
- Carte Lovelace incluse (`custom:mcz-maestro-card`), installée automatiquement.
- Suit la langue de Home Assistant : entités, carte et alertes en français, anglais,
  italien ou allemand (anglais pour les autres langues).
- Icône propre dans la liste des intégrations (Home Assistant 2026.3+).
- **Sécurités** contre la surchauffe et le gaspillage de granulés (voir plus bas).

Projet communautaire, sans lien avec MCZ.

## Installation (HACS)

1. HACS → menu ⋮ → **Dépôts personnalisés** → ajouter `https://github.com/Alardware/mcz-maestro`,
   catégorie **Intégration**.
2. Installer **MCZ Maestro (cloud)**, puis redémarrer Home Assistant.
3. **Paramètres → Appareils et services → Ajouter une intégration → MCZ Maestro**.
4. Saisir le nom, le **numéro de série** et l'**adresse MAC remote**. Les deux sont dans
   l'appli MCZ, menu **Liste des dispositifs** (le numéro de série aussi sur la plaque du poêle).

L'intégration vérifie en direct que le poêle répond avant de valider.

> 🔒 Le couple numéro de série + MAC suffit pour piloter le poêle via le cloud MCZ.
> Ne le publie pas (issue GitHub, forum, capture d'écran). L'intégration le garde dans
> Home Assistant et le masque dans les diagnostics.

Installation manuelle : copier `custom_components/mcz_maestro` dans `/config/custom_components/`.

## Entités

| Type | Entités |
|---|---|
| Thermostat | Marche/arrêt, consigne (pas 0,5 °C), T° ambiante, préréglages **Dynamic** / **Manuel** |
| Ventilateur | Ventilateur ambiance, ventilateurs canalisés 1 et 2 : vitesses 1–5 + Auto. Les canalisés sont désactivés par défaut si le poêle les annonce à l'arrêt lors de leur première détection : à activer sur la page de l'appareil si ton poêle en a |
| Sélecteur | Puissance 1–5 (utilisée en Manuel) |
| Interrupteurs | Eco Stop, Chrono, Silence, Active, Sons |
| Capteurs | État, alarme, T° ambiante, T° fumées, consigne, T° carte mère, puissance actuelle, extracteur fumées, vis sans fin (réel / consigne), Active (réel / consigne), heures avant entretien, temps de fonctionnement (total + par puissance), minutes avant extinction, allumages, saison, horloge du poêle, dernière commande envoyée (avec sa source : vous ou une sécurité) |
| Binaires | En chauffe, alarme, bougie, brasero à nettoyer, granulés vides (si capteur), cloud MCZ |
| Boutons | Réinitialiser l'alarme, mettre le poêle à l'heure, rafraîchir |

Volontairement absents : menu technique, réglages usine, diagnostic moteur.

Un poêle déjà en marche ou en pause Eco Stop n'est jamais rallumé de force : une demande
« chauffer » venue de HA (automatisation, planning, assistant) laisse le poêle respecter son
délai d'activation et son hystérésis de rallumage.
L'édition des plages Chrono reste dans l'appli MCZ (l'interrupteur Chrono les active).

## Carte

```yaml
type: custom:mcz-maestro-card
entity: climate.poele
# name: Salon   # optionnel
```

Cadran (T° ambiante, consigne ±0,5 °C), marche/arrêt, Dynamic/Manuel, puissance, ventilation,
Eco Stop / Chrono / Silence, bloc Infos, bandeau d'alarme avec réinitialisation.
Elle suit le thème Home Assistant (clair/sombre). Variables CSS facultatives :
`--mcz-accent`, `--mcz-heat-start`, `--mcz-heat-end`.

## Alarme sur le téléphone

Chaque nouvelle alarme déclenche l'événement `mcz_maestro_alarm`
(`code`, `label`, `state`, `device_id`) :

```yaml
automation:
  - alias: Poêle en alarme
    triggers:
      - trigger: event
        event_type: mcz_maestro_alarm
    actions:
      - action: notify.mobile_app_mon_iphone
        data:
          title: "Poêle en alarme"
          message: "{{ trigger.event.data.label }}"
```

## Sécurités

Actives par défaut, réglables dans **Configurer** sur l'intégration :

| Sécurité | Ce qu'elle fait | Défaut |
|---|---|---|
| Retour automatique | Eco Stop coupé depuis plus de N min → réactivé. Mode Manuel depuis plus de N min → retour en Dynamic. | 60 min |
| Seuil surchauffe | Pièce au-dessus du seuil, poêle en marche → Eco Stop et Dynamic réactivés **immédiatement**. | 27 °C |
| Seuil d'extinction | Pièce au-dessus du seuil, poêle en marche → **poêle éteint**. | 30 °C |
| Notification | Notification Home Assistant à chaque intervention, avec la raison. | activée |

- Chaque intervention déclenche aussi l'événement `mcz_maestro_safety`
  (`action`, `label`, `temperature`, `device_id`) pour vos automatisations.
- Le thermostat expose `eco_stop_restore_at` et `dynamic_restore_at` : l'heure du retour
  automatique prévu. La carte l'affiche (« Retour en Dynamic à 15:42 »).
- La carte demande une **confirmation** avant de passer en Manuel ou de couper Eco Stop.
- Une même action n'est jamais répétée avant 5 min.
- Le décompte repart de zéro après un redémarrage de Home Assistant ou un changement d'options.
- La température utilisée est celle que mesure le poêle (sa sonde ambiante).

## Options

**Configurer** sur l'intégration : intervalle de rafraîchissement (15–300 s, 30 par défaut) et sécurités (voir ci-dessus).
**Reconfigurer** : changer l'adresse MAC remote (module Wi-Fi remplacé).

## Dépannage

- Entités indisponibles : aucune donnée du poêle depuis 3 min. Vérifier que l'appli MCZ
  fonctionne ; l'intégration se reconnecte seule (5 s → 5 min).
- Le binaire **Cloud MCZ** indique l'état du lien avec le cloud.
- **Télécharger les diagnostics** (page de l'appareil) : état décodé + trames brutes, sans
  numéro de série ni MAC.

## Ajouter un réglage (Eco Stop, entrée ambiante, hors-gel…)

Les diagnostics contiennent la trame brute des paramètres (`frames.params`). Pour trouver
l'emplacement d'un réglage : télécharger les diagnostics, changer **un seul** réglage dans
l'appli MCZ, attendre une heure (ou recharger l'intégration), retélécharger, comparer les
deux trames.

## Développement

```bash
python -m venv venv && . venv/bin/activate
pip install pytest-homeassistant-custom-component
pytest                                   # 100+ tests, faux cloud MCZ intégré
python tests/card/shoot.py               # carte dans Chrome (playwright), captures dans tests/card/out
python tools/gen_translations.py         # régénère strings.json / en.json / fr.json
```

Le protocole (socket.io sur `app.mcz.it:9000`, trames `C|RecuperoInfo`,
`C|WriteParametri|id|valeur`) est documenté par la communauté Jeedom / openHAB ;
le code de ce dépôt est une réécriture indépendante.

## Soutenir

Cette intégration est développée sur mon temps libre. Si elle vous est utile, un café
aide à la faire vivre :

[![Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/alardware)

## Licence

MIT
