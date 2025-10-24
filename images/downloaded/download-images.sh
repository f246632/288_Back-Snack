#!/bin/bash
# Download images from Google URLs
urls=(
"https://lh3.googleusercontent.com/p/AF1QipMdJ6_3o-v6LjiVF7_F9oet8Y_KG3rJYuiXrG0N=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/p/AF1QipO-Ulh4SY4kc8SdmsMZcRAreUiCMcjwbg0WLmDh=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AC9h4npH66megcodotbf2J2RXErBQmtqYKIqJRzNogv6YjRP1KJ6xwhOyShbogIMhDZ06UYhfawUy9L_2y0-G7QOorRJvHAB1nxjD-9sS9wk5gT7fwNDeMPBU_sDylr0I2FM60n6UsmODQ=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AC9h4nqjevNvcccubR3DX21dKEo0M9Cw34QsblhUaxGbDJJvkcdbnZwX8eObGKnU99rvYzIvRZ0YDVVH9N4mPpAqEyh6c21Tx0U2QXsSFH3allhPbZlMEGIpyK7ZWTGVPPmKJUWCqBBC=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AC9h4np7IcKaQIKhJtwK27ExQrBekimfOxesKCJR1zWJj8OqmebTh9SoopjKcANzfMfQwJc80qtTvXitMxbwWG9Tx3pUAmqdBDG_4V2dCOfyTZJGzpuwlYDvwg_XH_bILUZa1kr_tWtXeg=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/p/AF1QipPFAGjTMpILENIM9YQnhTYg2awPT4sl3IUkvpML=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/p/AF1QipOMGDg-cXPgypM1EhzUP-bKjvWCESkVjmtmTr99=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AC9h4nohc4Rw1kIi8e9xm_eXUK8OgYjQksXTdI-tm9Vwrwif9PBjaPstuCEBwyVrRIhM1Aw5bQIVMGAO_aM1DB2YNGsHRe-vsygpAXNpX7HqxKCt-3Iezbo4YGUxvI_HIzGbjNJjeZ01kQ=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AC9h4np8svpDMrBD-nB44z0qlxiS3-Djl5rWGGjqt5Eruf-IO0oEn1H8_2hftRiCpJHAeJIdIP6FMlf-669uAnGO-_aqdXJHdWl6DyzY3zD0jKS2D6988iNmvr13BkY5gia8P05V-4pjDg=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AC9h4noSN1LbFKz2YcZJccrpQz3uoMBRdKGQb52VOXVwruPF_hIXTi8WEFy9CdbJBBe-qf2vgjGD8vP5dhYpCH9AkYcKQULjLVPT_s5CcPCt8BNPTkw5qJm9P48zM-9Ab-ZH92ls2iOqBQ=w1920-h1080-k-no"
)

counter=1
for url in "${urls[@]}"; do
  curl -L -o "image-${counter}.jpg" "$url" 2>/dev/null && echo "Downloaded image ${counter}" || echo "Failed image ${counter}"
  ((counter++))
done
