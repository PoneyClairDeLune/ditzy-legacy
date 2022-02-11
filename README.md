# Ditzy

🚰 WebSocket magic happens here. You can:

- [ ] Transform WebSocket connections to meek polling requests, getting around most restrictions.
- [ ] Organizing a WebSocket cluster.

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
A string controlling states of WebSocket connections. All commands are in fact integers encoded with Numeric Base 64. Commands with an even index are often for clients, and odd often for servers.

- [ ] `0.idenStr.randStr.hashStr`: Establishing a connection with no message data.
- [ ] `1.maxSegSize.maxSize.idenStr.randStr.hashStr`: Establishing a connection with no message data (success).
- [ ] `2.size.idenStr.randStr.hashStr`: Establishing a connection with full message data.
- [ ] `3.maxSegSize.maxSize.size.idenStr.randStr.hashStr`: Establishing a connection with full message data (success).
- [ ] `4.offset.segSize.size.idenStr.randStr.hashStr`: Establishing a connection with segmented message data.
- [ ] `5.idenStr.randStr.hashStr`: Data not finished sending.
- [ ] `6` (server): Connection does not exist.
- [ ] `7.idenStr.randStr.hashStr`: Data is sending.
- [ ] `8.randStr.hashStr`: Terminate the connection.
- [ ] `9.randStr.hashStr`: Connection is already terminated.
- [ ] `A.size.randStr.hashStr`: Sending a full message.
- [ ] `B.leftMsgCount.size.randStr.hashStr`: Receiving a full message.
- [ ] `C.offset.segSize.size.randStr.hashStr`: Sending a segment of message.
- [ ] `D.leftMsgCount.offset.segSize.size.randStr.hashStr`: Receiving a segment of message.
- [ ] `E.randStr.hashStr`: Keep-alive, or see if the server has more data to send.
- [ ] `F.randStr.hashStr`: Keep-alive, and no more data is available (or long polling downgrade success).
- [ ] `G-V`: Same as before, but used for long polling.
- [ ] `W.maxDelay.timeStamp`: Check if the server supports long polling.
- [ ] `X.clientTime.recvTime.sendTime`: Long polling reply message (or long polling upgrade success).
- [ ] `Y.maxDelay.timeStamp.randStr.hashStr`: Upgrade current connection to use long polling.
- [ ] `Z.randStr.hashStr` (client): Downgrade current connection to stop long polling.
- [ ] `b.maxSegSize`: Connection establishment denied due to exceeding of maximum segment size.
- [ ] `d.maxSize`: Connection establishment denied due to exceeding of maximum message size.
- [ ] `f.randStr.hashStr`: Client request denied (and the server should count the request as keep-alive).
