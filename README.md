# Poll ArcGIS Server
### Post to Microsoft Teams when server goes down!

Node.js app to poll an ArcGIS Server to check if the server is responding successfully.

If the server does not respond, you can send a message to up to 2 different Teams Channels.

### Configuration

In the environment file, specify your Time Zone and ArcGIS Server url with web adaptor.  Also, add one or two webhook URLs for Teams.

```env
TZ=PST
SERVER_URL_PLUS_WEB_ADAPTOR=https://server.url/arcgis   # include web adaptor
POLL_INTERVAL_IN_MINUTES=5

# Teams Logging
CHANNEL_1=https://outlook.office.com/webhook/....
CHANNEL_2=https://outlook.office.com/webhook/....
```

Update the code to change Teams cards.  At this time, this cannot be configured outside the code.

```js
const card = getSchema({
    themeColor: '0072C6',
    title: `ArcGIS Server appears to be down on the server: ${SERVER}`,
    text: '', //optional
    actionText: 'Open ArcGIS Server URL',
    actionUrl: arcgisServerUrl, // same as polling url
})
```

### Run the app:

```
# Development - npm run dev
dotenvx run -- nodemon index.js

# Production - npm run start
dotenvx run -- node index.js
```

### Once running, you should see something like this:
```bash
❯ node index.js 
Poll Interval -> 5 minutes
Server Up at 02/21/2024 12:18:58 PST.  Server version: 11.2
Server Up at 02/21/2024 12:23:58 PST.  Server version: 11.2
Server Up at 02/21/2024 12:28:58 PST.  Server version: 11.2
```
##### (but it's better as a service... obviously)

### Running As A Service

I leave it you to decide how to run this Node.js app as a service on your own infrastructure, such as PM2, Windows Task Scheduler, Cron jobs, etc.
