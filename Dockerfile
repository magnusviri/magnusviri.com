FROM ruby:latest

WORKDIR /site

ENV LANG=C.UTF-8 \
    LC_ALL=C.UTF-8

RUN gem install bundler

EXPOSE 4000

CMD [ "/site/docker-entry.sh"]
