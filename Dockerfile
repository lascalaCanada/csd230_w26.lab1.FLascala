# Stage 1: Node builds the React files (frontend/dist)
FROM node:22.23.2-bookworm-slim AS frontend
WORKDIR /ui
# Copy only the package files first, so Docker can reuse this step when the source changes
COPY frontend/package.json frontend/package-lock.json ./
RUN npm install --global npm@10.9.8 && npm ci
COPY frontend/ ./
RUN npm run build

# Stage 2: Maven builds the Spring Boot JAR (Java 26)
FROM eclipse-temurin:26-jdk-noble AS build
WORKDIR /app
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN chmod +x mvnw
COPY src/ src/
# Put the React files inside Spring's static folder (nothing is deleted)
COPY --from=frontend /ui/dist/ src/main/resources/static/
# Only packaging here. The tests run in the CI job (clean verify)
RUN ./mvnw -B -DskipTests package && cp target/*.jar /app/application.jar

# Stage 3: small runtime image with only Java and the JAR
FROM eclipse-temurin:26-jre-noble AS runtime
WORKDIR /app
COPY --from=build /app/application.jar ./application.jar
# The cloud profile is the default inside the container
ENV SPRING_PROFILES_ACTIVE=render
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/application.jar"]
