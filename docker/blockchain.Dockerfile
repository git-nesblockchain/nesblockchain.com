FROM node:24-alpine
WORKDIR /app
COPY --chown=node:node blockchain/index.html blockchain/server.js ./
USER node
EXPOSE 3000
CMD ["node", "server.js"]
