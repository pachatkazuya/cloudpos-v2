{{/*
Chart name
*/}}
{{- define "cloudpos.name" -}}
{{- default .Chart.Name .Values.nameOverride | trunc 63 | trimSuffix "-" }}
{{- end }}

{{/*
Fully qualified release name
*/}}
{{- define "cloudpos.fullname" -}}
{{- if .Values.fullnameOverride }}
{{- .Values.fullnameOverride | trunc 63 | trimSuffix "-" }}
{{- else }}
{{- $name := default .Chart.Name .Values.nameOverride }}
{{- if contains $name .Release.Name }}
{{- .Release.Name | trunc 63 | trimSuffix "-" }}
{{- else }}
{{- printf "%s-%s" .Release.Name $name | trunc 63 | trimSuffix "-" }}
{{- end }}
{{- end }}
{{- end }}

{{/*
Chart label value
*/}}
{{- define "cloudpos.chart" -}}
{{- printf "%s-%s" .Chart.Name .Chart.Version | replace "+" "_" | trunc 63 | trimSuffix "-" }}
{{- end }}

{{/*
Common labels (applied to all resources)
*/}}
{{- define "cloudpos.labels" -}}
helm.sh/chart: {{ include "cloudpos.chart" . }}
{{ include "cloudpos.selectorLabels" . }}
{{- if .Chart.AppVersion }}
app.kubernetes.io/version: {{ .Chart.AppVersion | quote }}
{{- end }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
{{- end }}

{{/*
Selector labels
*/}}
{{- define "cloudpos.selectorLabels" -}}
app.kubernetes.io/name: {{ include "cloudpos.name" . }}
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}

{{/*
Namespace
*/}}
{{- define "cloudpos.namespace" -}}
{{- .Release.Namespace }}
{{- end }}

{{/*
PostgreSQL service host (Bitnami chart naming convention)
*/}}
{{- define "cloudpos.postgresHost" -}}
{{- printf "%s-postgresql" .Release.Name }}
{{- end }}

{{/*
Redis master service host
*/}}
{{- define "cloudpos.redisHost" -}}
{{- printf "%s-redis-master" .Release.Name }}
{{- end }}

{{/*
RabbitMQ service host
*/}}
{{- define "cloudpos.rabbitmqHost" -}}
{{- printf "%s-rabbitmq" .Release.Name }}
{{- end }}
