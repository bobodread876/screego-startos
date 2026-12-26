FROM scratch
COPY notices/ /usr/share/licenses/screego/
ARG TARGETARCH
LABEL org.opencontainers.image.source="https://github.com/bobodread876/screego-startos" \
      org.opencontainers.image.licenses="GPL-3.0-only"
COPY passwd group /etc/
COPY --chmod=0555 .stage/${TARGETARCH}/screego /app/screego
WORKDIR /app
USER screego
ENTRYPOINT ["/app/screego"]
