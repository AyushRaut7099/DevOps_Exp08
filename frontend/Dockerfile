# ================================================
# Frontend Container - Dockerfile
# Serves the Student Feedback HTML Form
# Base Image: nginx
# ================================================

FROM nginx:alpine

WORKDIR /usr/share/nginx/html

RUN rm -rf ./*

COPY index.html .
COPY style.css .
COPY script.js .

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
