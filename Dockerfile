FROM nginx:alpine

COPY dist/taskflow/browser/ /usr/share/nginx/html/

EXPOSE 80
