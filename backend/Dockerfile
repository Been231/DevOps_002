FROM node:18-alpine
WORKDIR /app
# Tạo file package.json ảo để chạy được lệnh install
RUN echo '{"dependencies":{"express":"^4.18.2","mongoose":"^7.0.0","dotenv":"^16.0.0","cors":"^2.8.5"}}' > package.json
RUN npm install
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]