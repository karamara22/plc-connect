# PLC Connection App

A small PLC connection app built with React and TypeScript.
There is no real PLC, so the connection is simulated.

## Features

- Connect and disconnect
- IP address validation
- Connection status
- Error messages
- PLC information
- Cycle counter
- Connection history
- Clear history

## Requirements

- Node.js 22.12 or a newer supported version
- npm

## Setup

1. Download or clone the project.
2. Open the project folder in a terminal.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Run the app:

   ```bash
   npm run dev
   ```

5. Open the URL shown in the terminal.

## Usage

Enter `192.168.1.166` and click Connect.

If the connection is successful, the PLC status changes
to online and the device information appears.

Other IP addresses will give an error message.

Click Disconnect to close the connection.

The cycle counter increases every second while connected.
The latency is fixed at 4 ms.

The last 5 connection events are shown in the history.
You can clear them with the Clear History button.

## Notes

The PLC information is simulated.
Connection history is cleared when the page is refreshed.