# Installation and updates

The Windows and macOS desktop packages include the application and its required .NET runtime. No separate .NET installation is needed.

## Windows

1. Extract the **entire Windows x64 ZIP** to a local folder.
2. Open the extracted folder and run **Klima3D.exe**.
3. Keep the executable, libraries and supporting folders together. Move the whole folder if relocating the application.

Do not run the application from inside the ZIP. The **Sample Weather Files** folder contains EPWs that can be selected with **Load EPW…**.

## macOS

1. Open the DMG for your Mac: **osx-arm64** for Apple Silicon or **osx-x64** for Intel.
2. Drag **Klima3D.app** to **Applications**.
3. Eject the DMG and run the application from Applications.

Copy the optional **Sample Weather Files** folder to your own files if required. The application contains an Ithaca example EPW and does not need that folder to start.

## Updates

Save open studies before replacing the application. On Windows, extract the new package as a complete folder. On macOS, replace the application in Applications.

Keep a copy of important projects before opening them in a newer version. Older applications may not read newer project formats. The optional assistant's downloaded model is stored separately and survives application updates.

## Rhino and Grasshopper

The plugins require **Rhino 8.27 or later** running on .NET Core. They are separate from the desktop application.

Use the plugin files and dependencies supplied with your distribution. Load the `.rhp` through Rhino's plugin installer or drag it into Rhino. For Grasshopper, place the supplied files and dependencies in its Libraries folder, then restart Rhino. See [Rhino](rhino-plugin.html) and [Grasshopper](grasshopper.html) for operation.

## Optional assistant

Choose **Assistant → Download local assistant**. Setup requires an internet connection, about 2.5 GB of downloads plus a runtime, and about 4 GB of free disk space. No account or API key is needed. All analyses work without it.
