ARG TZ=Europe/Kyiv
ARG CLAUDE_CODE_VERSION=latest

FROM node:22

ARG TZ
ARG CLAUDE_CODE_VERSION
ENV TZ=$TZ

# Utilities for the firewall, dev tools and non-root sudo
RUN apt-get update && apt-get install -y --no-install-recommends \
    iptables \
    ipset \
    sudo \
    curl \
    git \
    zsh \
    fzf \
    vim \
    less \
    python3 \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# The non-root user node already exists in the node:22 base
RUN printf '%s\n' \
      "node ALL=(root) NOPASSWD: /usr/local/bin/init-firewall.sh" \
      "node ALL=(root) NOPASSWD: /usr/sbin/iptables -L*, /usr/sbin/ip6tables -L*" \
      > /etc/sudoers.d/node-firewall \
    && chmod 0440 /etc/sudoers.d/node-firewall

# Init firewall script - copied from the build context (next to the Dockerfile)
COPY init-firewall.sh /usr/local/bin/init-firewall.sh
RUN chmod +x /usr/local/bin/init-firewall.sh

# Validate CLAUDE_CODE_VERSION to avoid shell injection via --build-arg.
# Allow only latest, semver-like tags and hex commits.
RUN echo "${CLAUDE_CODE_VERSION}" | grep -qE '^(latest|[0-9a-zA-Z._-]+)$' || \
    (echo "ERROR: invalid CLAUDE_CODE_VERSION='${CLAUDE_CODE_VERSION}'" && exit 1) \
    && npm install -g "@anthropic-ai/claude-code@${CLAUDE_CODE_VERSION}"

# Prepare directories for named volumes so the non-root node user can write
# (a fresh named volume inherits ownership from the image's mount point).
RUN mkdir -p /home/node/.claude /commandhistory \
    && chown -R node:node /home/node/.claude /commandhistory

USER node
WORKDIR /workspace