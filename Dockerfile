FROM node:18-alpine

WORKDIR /app

COPY . .

RUN npm init -y
RUN npm install express mongoose body-parser

EXPOSE 3001

CMD ["node", "server.js"]
