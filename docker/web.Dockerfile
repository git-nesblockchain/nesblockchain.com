FROM nginx:stable-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/index.html
COPY privacy/index.html /usr/share/nginx/html/privacy/index.html
COPY terms/index.html /usr/share/nginx/html/terms/index.html
