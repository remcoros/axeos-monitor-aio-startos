import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.0.0:11',
  releaseNotes: {
    en_US:
      'Updates to [Grafana 13.3.2](https://github.com/grafana/grafana/releases/tag/v13.3.2) with security fixes and [Prometheus 3.16.0](https://github.com/prometheus/prometheus/releases/tag/v3.16.0) with storage and query fixes. The AxeOS dashboards still use Prometheus and Grafana’s built-in annotations. Custom dashboards that use other bundled datasource backends, such as InfluxDB or Loki, can no longer query those sources.',
    es_ES:
      'Actualiza a [Grafana 13.3.2](https://github.com/grafana/grafana/releases/tag/v13.3.2) con correcciones de seguridad y a [Prometheus 3.16.0](https://github.com/prometheus/prometheus/releases/tag/v3.16.0) con correcciones de almacenamiento y consultas. Los paneles de AxeOS siguen usando Prometheus y las anotaciones integradas de Grafana. Los paneles personalizados que usan otras fuentes de datos incluidas, como InfluxDB o Loki, ya no pueden consultarlas.',
    de_DE:
      'Aktualisiert [Grafana auf 13.3.2](https://github.com/grafana/grafana/releases/tag/v13.3.2) mit Sicherheitskorrekturen und [Prometheus auf 3.16.0](https://github.com/prometheus/prometheus/releases/tag/v3.16.0) mit Korrekturen für Speicherung und Abfragen. Die AxeOS-Dashboards verwenden weiterhin Prometheus und die integrierten Grafana-Annotationen. Eigene Dashboards können andere mitgelieferte Datenquellen wie InfluxDB oder Loki nicht mehr abfragen.',
    pl_PL:
      'Aktualizuje [Grafanę do wersji 13.3.2](https://github.com/grafana/grafana/releases/tag/v13.3.2) z poprawkami bezpieczeństwa i [Prometheusa do wersji 3.16.0](https://github.com/prometheus/prometheus/releases/tag/v3.16.0) z poprawkami przechowywania danych i zapytań. Pulpity AxeOS nadal używają Prometheusa i wbudowanych adnotacji Grafany. Własne pulpity nie mogą już odpytywać innych dołączonych źródeł danych, takich jak InfluxDB lub Loki.',
    fr_FR:
      'Met à jour [Grafana vers la version 13.3.2](https://github.com/grafana/grafana/releases/tag/v13.3.2) avec des correctifs de sécurité et [Prometheus vers la version 3.16.0](https://github.com/prometheus/prometheus/releases/tag/v3.16.0) avec des correctifs de stockage et de requêtes. Les tableaux de bord AxeOS utilisent toujours Prometheus et les annotations intégrées de Grafana. Les tableaux de bord personnalisés ne peuvent plus interroger les autres sources de données incluses, telles qu’InfluxDB ou Loki.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
