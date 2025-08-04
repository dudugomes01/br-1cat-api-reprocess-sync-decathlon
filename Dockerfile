FROM node:22-slim AS dependencies
WORKDIR /usr

# Install global dependencies
COPY package.json ./
COPY tsconfig.json ./
COPY src ./src

RUN npm install -g npm@11.4.2
RUN npm -v
RUN npm install
RUN npm run build

# Copy the built files to a separate directory
FROM amazon/aws-lambda-nodejs:22 AS build

#Usado pelo datadog
ARG DD_ENV
ARG DD_VERSION
ARG DD_API_KEY


ENV NODE_OPTIONS=--enable-source-maps
COPY package.json ${LAMBDA_TASK_ROOT}
COPY .env ${LAMBDA_TASK_ROOT}
COPY --from=dependencies /usr/dist  ${LAMBDA_TASK_ROOT}/src

#Datadog
ENV DD_API_KEY=${DD_API_KEY}
ENV DD_ENV=${DD_ENV}
ENV DD_VERSION=${DD_VERSION}
ENV DD_TAGS="env:${DD_ENV},service:br-1cat-lambda-template,version:${DD_VERSION},team:CE-ARCHITECTURE-BR,group:onecatalog"
ENV DD_SERVICE=br-1cat-lambda-template
ENV DD_SITE=datadoghq.eu
ENV DD_TRACE_ENABLED=true
ENV DD_LOGS_INJECTION=true
ENV DD_TRACE_ANALYTICS_ENABLED=true

ENV DD_SERVERLESS_LOGS_ENABLED=true
ENV DD_PROFILING_ENABLED=true
ENV DD_IAST_ENABLED=true

ENV DD_LAMBDA_HANDLER=src/index.handler

#Modo Debug
# ENV DD_LOG_LEVEL=debug
# ENV DD_TRACE_DEBUG=true


COPY --from=public.ecr.aws/datadog/lambda-extension:latest /opt/extensions/ /opt/extensions
#Fim datadog

RUN npm install --only=production

CMD [ "node_modules/datadog-lambda-js/dist/handler.handler" ]
