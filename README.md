# Example PHP in Node.JS Project

## Setup

### Volta

Node version for this project is maintained using volta, install it using

```shell
curl https://get.volta.sh | bash

volta install node
```

### Install Dependencies

```shell
npm i
```

### Install OS Dependencies

This project uses [`@platformatic/php-node`](https://github.com/platformatic/php-node), which requires certain packages to be installed on your OS. For this project we're using MacOS so run following command to install them all at once.

```bash
./setup.sh
```

## Run Project

```bash
npm run dev
```
