# ws-meek

🚰 Transform WebSocket connections to meek polling requests, getting around most restrictions.

## Use cases
* Your web application needs a bidirectional data channel, but due to restrictions (e.g. reverse proxies or CDNs not supporting bidirectional connections), a WebSocket connection is not usable.
* Data channels must be left opened even when the network changes.

## Components
### Repeater
A simple WebSocket repeater to debug WebSocket connections.

### Web client
Use meek connections in browsers, just like how you would use Tor.

However, due to browser limitations, server configurations are also limited.

### Client
Meek client.

### Server
Meek server.

## Modes
### Cookie
Embeds connection IDs and commands

### User agent

### Custom header

## Techniques
### Encoding modes
* `cookie`: `cookie1=value1; cookie 2=value 2; cookie3=value3`
* `etag`: `A/"data" B/"data" C/"data"`
* `json`: Vanilla JSON.
* `meta`: `key1=value1, key 2=value 2`
* `ua`: `Key1/Version (Data) Key2/Version Key3/Version (Data)`

### Connection IDs

### Commands
A string controlling states of WebSocket connections.

#### Close connections
