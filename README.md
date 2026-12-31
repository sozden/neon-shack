# Neon Shack 2027

*[Türkçe](README.tr.md)*

A free 2027 calendar wallpaper for radio amateurs, with your callsign in neon.

**[Make yours: sozden.github.io/neon-shack](https://sozden.github.io/neon-shack/)**

![Modern radio with a warm white neon sign](samples/modern.jpg)

| Vintage radio, ice blue neon | Phone, pink neon |
|---|---|
| ![Vintage radio](samples/vintage.jpg) | <img src="samples/phone.jpg" height="400" alt="Phone layout"> |

## QO-100 edition

The radio is tuned to 10489.777 MHz on the narrowband transponder of Es'hail-2, with the matching 2400.277 MHz uplink and the PSK beacon at 10489.750 MHz on the waterfall. The sign gets a small second line that reads QO-100.

![QO-100 edition](samples/qo100.jpg)

## How to use it

1. Type your callsign (up to 10 characters; `/P` and `/QRP` work too).
2. Pick a radio (modern, vintage or QO-100), a neon colour and your screen size.
3. Pick the calendar language and the first day of the week.
4. Download the wallpaper as JPG or PNG.

The page suggests your own screen size. Ready-made sizes cover common monitors, ultrawide screens, phones and tablets, and you can enter any size from 320 to 7680 pixels.

## Privacy

Everything is drawn in your browser. Your callsign is not sent anywhere. Your choices are remembered only on your own device.

## How it works

This is a static page with no server and no external libraries.

- `neon.js` draws the neon sign, the light it throws on the wall and the callsign on the radio.
- `takvim.js` fits the scene to the screen and draws the calendar.
- `uyg.js` runs the page.

To run it locally, serve the folder with any web server, for example `python -m http.server`, and open the address it prints.

## About the images

The room (desk, lamp, curtain, key and microphones) comes from an AI-generated image made with Google Gemini. The two radios were designed and rendered for this project; they do not depict any real brand or model.

## License

The code is under [GPL-3.0](LICENSE). The Oswald typeface is under the [SIL Open Font License](fonts/OFL.txt). You are welcome to use and share the wallpapers you make.

73!
