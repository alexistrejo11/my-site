# Grafana

Grafana is an open-source platform for monitoring and observability. It is a tool that helps you visualize your data and make it easier to understand.

## Features
 - Visualize data
 - Alerting
 - Dashboards
 - Explore data
 - Share data
 - Import data
 - Export data


# Architecture

> Component oriented architecture

### Frontend
 - React

### Backend
  - Go

### Data Sources
 - Prometheus
 - InfluxDB
 - MySQL
 - PostgreSQL
 - MongoDB
 - Redis
 - Elasticsearch
 - S3
 - GCP
 - Azure

### Inner Storage (Config persistence)
  - SQLite
  - MySQL

### API and Plugins
  - REST API
  - Plugins

### Alerts
  - Slack
  - Email
  - Grafana Alerting


## Key Concepts
 ### Dashboard
  - A dashboard is a collection of panels that display data in a visual way.
  - Is a collection of panels that display data in a visual way.
  - Customizable and reusable.
  - Can be shared with others.
  ### Panel
    - An individual component of a dashboard that displays data in a visual way.
  ### Data Source
    - Grafana connects to data sources to fetch data and display it in a visual way.
    - Can be a Prometheus, InfluxDB, MySQL, PostgreSQL, MongoDB, Redis, Elasticsearch, S3, GCP, Azure, etc.
  ### Query
    - A query is a query to the data source.
  ### Alert
    - An alert is a rule that triggers an action when a condition is met. 
    - This can be used to notify and monitor the system.