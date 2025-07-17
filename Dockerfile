FROM node:22-slim AS dependencies
WORKDIR /usr

# Install global dependencies
COPY package.json ./
COPY tsconfig.build.json ./
COPY src ./src

RUN npm install -g npm@11.4.2
RUN npm -v
RUN npm install
RUN npm run build

# Copy the built files to a separate directory
FROM amazon/aws-lambda-nodejs:22 AS build
ENV NODE_OPTIONS=--enable-source-maps
COPY package.json ${LAMBDA_TASK_ROOT}
COPY .env ${LAMBDA_TASK_ROOT}
COPY --from=dependencies /usr/dist  ${LAMBDA_TASK_ROOT}/src

RUN npm install --only=production
CMD [ "src/index.handler" ]
