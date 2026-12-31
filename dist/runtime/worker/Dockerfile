# Node 24 runtime image with the matching Cloudflare Sandbox file helper.
FROM node:24-trixie-slim

COPY --from=docker.io/cloudflare/sandbox:1.0.1 /usr/local/bin/sandbox-shim /usr/local/bin/sandbox-shim

RUN mkdir -p /workspace /opt/luzacode

WORKDIR /opt/luzacode

# The language servers and their bridge are part of the immutable runtime image.
# Project dependencies are installed separately with lifecycle scripts disabled.
RUN npm install --prefix /opt/luzacode --no-audit --no-fund --ignore-scripts \
      ws@8.23.4 \
    && npm install --global --no-audit --no-fund --ignore-scripts \
      typescript@6 \
      typescript-language-server@6.1.0 \
      vscode-langservers-extracted@4.10.0 \
      pyright@1.1.414

COPY container/launch.cjs /opt/luzacode/launch.cjs
COPY container/lsp-bridge.cjs /opt/luzacode/lsp-bridge.cjs
COPY container/static-preview.cjs /opt/luzacode/static-preview.cjs

ENV NODE_PATH=/opt/luzacode/node_modules
ENV NODE_EXTRA_CA_CERTS=/etc/cloudflare/certs/cloudflare-containers-ca.crt

WORKDIR /workspace
CMD ["sleep", "infinity"]
