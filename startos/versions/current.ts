import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { rm } from 'node:fs/promises'
import { sdk } from '../sdk'

export const current = VersionInfo.of({
  version: '1.0.0:11',
  releaseNotes: {
    en_US:
      'Updates to Grafana 13.3.2 with security fixes ([13.3.1](https://github.com/grafana/grafana/releases/tag/v13.3.1), [13.3.2](https://github.com/grafana/grafana/releases/tag/v13.3.2)) and [Prometheus 3.16.0](https://github.com/prometheus/prometheus/releases/tag/v3.16.0) with storage and query fixes. Most of Grafana’s built-in data sources, such as InfluxDB and Loki, are now turned off: dashboards and alert rules that query one stop working. The AxeOS dashboards are unaffected.\n\nGrafana now skips background plugin downloads. The optional Drilldown and Advisor apps, installing or removing plugins in Grafana, external snapshots, and Grafana Cloud Migration are disabled.',
    es_ES:
      'Actualiza a Grafana 13.3.2 con correcciones de seguridad ([13.3.1](https://github.com/grafana/grafana/releases/tag/v13.3.1), [13.3.2](https://github.com/grafana/grafana/releases/tag/v13.3.2)) y a [Prometheus 3.16.0](https://github.com/prometheus/prometheus/releases/tag/v3.16.0) con correcciones de almacenamiento y consultas. La mayoría de las fuentes de datos integradas de Grafana, como InfluxDB y Loki, quedan desactivadas: los paneles y las reglas de alerta que consultan alguna de ellas dejan de funcionar. Los paneles de AxeOS no se ven afectados.\n\nGrafana deja de descargar complementos en segundo plano. Se desactivan las aplicaciones opcionales Drilldown y Advisor, la instalación o eliminación de complementos en Grafana, las instantáneas externas y Grafana Cloud Migration.',
    de_DE:
      'Aktualisiert Grafana auf 13.3.2 mit Sicherheitskorrekturen ([13.3.1](https://github.com/grafana/grafana/releases/tag/v13.3.1), [13.3.2](https://github.com/grafana/grafana/releases/tag/v13.3.2)) und [Prometheus auf 3.16.0](https://github.com/prometheus/prometheus/releases/tag/v3.16.0) mit Korrekturen für Speicherung und Abfragen. Die meisten integrierten Datenquellen von Grafana, etwa InfluxDB und Loki, sind jetzt deaktiviert: Dashboards und Alarmregeln, die eine davon abfragen, funktionieren nicht mehr. Die AxeOS-Dashboards sind nicht betroffen.\n\nGrafana lädt keine Plugins mehr im Hintergrund herunter. Die optionalen Drilldown- und Advisor-Apps, die Installation und Deinstallation von Plugins in Grafana, externe Snapshots und Grafana Cloud Migration sind deaktiviert.',
    pl_PL:
      'Aktualizuje Grafanę do wersji 13.3.2 z poprawkami bezpieczeństwa ([13.3.1](https://github.com/grafana/grafana/releases/tag/v13.3.1), [13.3.2](https://github.com/grafana/grafana/releases/tag/v13.3.2)) i [Prometheusa do wersji 3.16.0](https://github.com/prometheus/prometheus/releases/tag/v3.16.0) z poprawkami przechowywania danych i zapytań. Większość wbudowanych źródeł danych Grafany, takich jak InfluxDB i Loki, jest teraz wyłączona: pulpity i reguły alertów, które odpytują którekolwiek z nich, przestają działać. Pulpity AxeOS działają bez zmian.\n\nGrafana nie pobiera już wtyczek w tle. Opcjonalne aplikacje Drilldown i Advisor, instalowanie i usuwanie wtyczek w Grafanie, zewnętrzne migawki oraz Grafana Cloud Migration są wyłączone.',
    fr_FR:
      'Met à jour Grafana vers la version 13.3.2 avec des correctifs de sécurité ([13.3.1](https://github.com/grafana/grafana/releases/tag/v13.3.1), [13.3.2](https://github.com/grafana/grafana/releases/tag/v13.3.2)) et [Prometheus vers la version 3.16.0](https://github.com/prometheus/prometheus/releases/tag/v3.16.0) avec des correctifs de stockage et de requêtes. La plupart des sources de données intégrées à Grafana, comme InfluxDB et Loki, sont désormais désactivées : les tableaux de bord et les règles d’alerte qui en interrogent une cessent de fonctionner. Les tableaux de bord AxeOS ne sont pas concernés.\n\nGrafana ne télécharge plus de plugins en arrière-plan. Les applications facultatives Drilldown et Advisor, l’installation et la suppression de plugins dans Grafana, les instantanés externes et Grafana Cloud Migration sont désactivés.',
  },
  migrations: {
    up: async () => {
      // Grafana prefers these volume copies to the image's bundled plugins.
      for (const id of ['prometheus', 'canvas']) {
        await rm(sdk.volumes.grafana.subpath(`var/lib/grafana/plugins/${id}`), {
          recursive: true,
          force: true,
        })
      }
    },
    down: IMPOSSIBLE,
  },
})
