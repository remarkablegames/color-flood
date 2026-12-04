<p align="center">
  <img src="public/logo.svg" width="100" alt="Color Flood">
</p>

# Color Flood

[![build](https://github.com/remarkablegames/color-flood/actions/workflows/build.yml/badge.svg)](https://github.com/remarkablegames/color-flood/actions/workflows/build.yml)
[![test](https://github.com/remarkablegames/color-flood/actions/workflows/test.yml/badge.svg)](https://github.com/remarkablegames/color-flood/actions/workflows/test.yml)
[![codecov](https://codecov.io/gh/remarkablegames/color-flood/graph/badge.svg?token=R1WrClC9wL)](https://codecov.io/gh/remarkablegames/color-flood)

🎨 Take over the grid one color at a time. Choose colors to absorb connected tiles, spread across the board, and clear every square before you run out of moves.

Play in your browser:

- [remarkablegames](https://remarkablegames.org/color-flood/)

Or download for desktop:

- [Windows](https://github.com/remarkablegames/color-flood/releases/latest/download/windows.zip)
- [macOS](https://github.com/remarkablegames/color-flood/releases/latest/download/macos.zip)
- [Linux](https://github.com/remarkablegames/color-flood/releases/latest/download/linux.zip)

## Prerequisites

[nvm](https://github.com/nvm-sh/nvm#installing-and-updating):

```sh
brew install nvm
```

## Install

Clone the repository:

```sh
git clone https://github.com/remarkablegames/color-flood.git
cd color-flood
```

Install the dependencies:

```sh
npm install
```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the game in development mode.

Open [http://127.0.0.1:5173](http://127.0.0.1:5173) to view it in the browser.

The page will reload if you make edits.

You will also see any errors in the console.

### `npm run build`

Builds the game for production to the `dist` folder.

It correctly bundles in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.

Your game is ready to be deployed!

### `npm run lint`

Checks the code quality.

### `npm run lint:tsc`

Checks for type errors.

### `npm test`

Runs the tests.

## License

[MIT](LICENSE)
