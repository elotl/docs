---
title: Sending Logs to a Loki service
description: Sending Elotl Luna Logs to a Loki service
---
# Sending Logs to a Loki service

By default the logs for luna-manager and luna-webhook will be sent to a
secure Loki instance in the [Grafana Cloud](https://grafana.net/) via
[Promtail](https://grafana.com/docs/loki/latest/clients/promtail/) as
a sidecar.

We use this data to help you run the service more efficiently. No private
information is written in the logs.

To disable sending logs to Elotl’s Loki server, set the Helm value `telemetry`
to false:

```
    $ ./deploy.sh <cluster-name> <region> --set telemetry=false
```
