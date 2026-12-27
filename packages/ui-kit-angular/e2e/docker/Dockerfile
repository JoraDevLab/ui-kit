# Browser server for the Storybook suites (e2e/docker/global-setup.ts builds and starts it).
# Only the browser runs here: the Playwright runner, the report and the baselines stay on
# the host. PW_VERSION must equal the installed @playwright/test, or the client refuses to
# connect; global-setup.ts passes the installed version, so do not hardcode one.
ARG PW_VERSION
FROM mcr.microsoft.com/playwright:v${PW_VERSION}-noble
ARG PW_VERSION
RUN npm install --global playwright@${PW_VERSION} && npm cache clean --force
USER pwuser
EXPOSE 3000
CMD ["playwright", "run-server", "--port=3000", "--host=0.0.0.0"]
