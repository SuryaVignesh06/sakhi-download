# Sakhi download site

A static GitHub Pages site for [Sakhi Desktop 1.0.1 stable](https://github.com/SuryaVignesh06/Sakhi-Island/releases/tag/v1.0.1), [Windows 1.0.3 Beta 1](https://github.com/SuryaVignesh06/Sakhi-Island/releases/tag/v1.0.3-beta.1), and the [macOS and Linux 1.0.2 beta](https://github.com/SuryaVignesh06/Sakhi-Island/releases/tag/v1.0.2-beta.1).

## Preview locally

Run `python -m http.server 4173` from the repository root and open `http://localhost:4173/`.

The primary download button suggests an installer on desktop browsers. The platform cards have direct GitHub download links for browsers with JavaScript disabled. With JavaScript enabled, the setup guide opens before the transfer. Start download hands the selected file to the browser. The guide keeps the selected package and transfer status visible through the installation and startup steps. The browser’s Downloads panel shows the actual byte progress and completion.

Windows package links use `data-unsigned` to show the SmartScreen notice before download. Remove the attribute from an installer link after verifying its trusted publisher signature.

SF Pro Rounded is used when available as a system font. Inter Tight is bundled under the SIL Open Font License for the fallback. `assets/sakhi.png` is the Sakhi logo. The ImageGen wallpaper is saved at `assets/desktop-wallpaper.webp`.

<details>
<summary>Wallpaper prompt</summary>

A single cinematic ultra-wide desktop wallpaper for Sakhi, an original calm AI desktop assistant brand. No writing, no device, no UI, no logos, no interface. Deep indigo and soft lavender blue-hour sky (#171333 indigo top), a deep valley of rounded distant mountains and still alpine lake, low horizon around 62% of height, curved foreground lake shore along one corner, layers of silhouette with muted periwinkle haze, sparse pine trees, a soft warm ethereal light on the horizon reflecting in water, realistic but refined atmospheric landscape photography, subtle grain, no strong sun disk or stars. Rich violet shadows, very light pastel colour accent near horizon only. The top 25% relatively dark and visually quiet so a pure-black UI widget can be overlaid separately. Wide 16:9 composition. Crisp and premium without oversaturation.

</details>
