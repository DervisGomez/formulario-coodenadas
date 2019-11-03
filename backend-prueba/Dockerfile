FROM node:8.10

WORKDIR /APP

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 8888

CMD ["npm","start"]