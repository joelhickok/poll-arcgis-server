import fetch from 'node-fetch'
import format from 'date-fns/format/index.js'
import subHours from 'date-fns/subHours/index.js'
import getSchema from './getSchemaForTeams.js'

const SERVER = process.env.SERVER_URL_PLUS_WEB_ADAPTOR

let posted = false
const arcgisServerUrl = `${SERVER}/rest?f=json`
const getNow = () => format(subHours(Date.now(), 1), `MM/dd/yyyy h:mm:ss '${process.env.TZ}}'`)
const pollInterval = 1000 * 60 * process.env.POLL_INTERVAL_IN_MINUTES

console.log(`\nPoll Interval -> ${process.env.POLL_INTERVAL_IN_MINUTES} minutes`)

const run = async () => {
    // Check if the server is up and catch the error if it is down
    // Use the catch block to handle your reaction to the server going down
    try {
        const response = await fetch(arcgisServerUrl)
        const json = await response.json()
        console.log(`Server Up at ${getNow()}.  Server version: ${json.currentVersion}`)
        posted = false
    } catch (err) {
        // console.log(err);
        console.log('\nServer down:')
        console.log(`\tType: ${err.type}`)
        console.log(`\tCode: ${err.code}`)
        console.log(`\tCode: ${err.message}`)
        if (!posted && err.code === 'ENOTFOUND') {
            const urls = {
                channel1: process.env.CHANNEL_1,
                channel2: process.env.CHANNEL_2,
            }

            card.text = `This was observed at ${getNow()}`

            const responses = []

            if (urls.CHANNEL_1) {
                const card = getSchema({
                    themeColor: '0072C6',
                    title: `ArcGIS Server appears to be down on the server: ${SERVER}`,
                    text: '', //optional
                    actionText: 'Open ArcGIS Server URL',
                    actionUrl: arcgisServerUrl, // same as polling url
                })
                const channel1Response = fetch(urls.channel1, {
                    method: 'POST',
                    body: JSON.stringify(card),
                    headers: { 'Content-Type': 'application/json' }
                }).catch(err => err)
                responses.push(channel1Response)
            }

            if (urls.CHANNEL_2) {
                const channel2Response = fetch(urls.channel2, {
                    method: 'POST',
                    body: JSON.stringify(card),
                    headers: { 'Content-Type': 'application/json' }
                }).catch(err => err)
                responses.push(channel2Response)
            }

            // Promise.all to process both Teams API calls at once
            const results = await Promise.all(responses)
            console.log(results)

            posted = true

            if (results[0].statusText === 'OK') {
                console.log('Posted Teams message to Channel 1.')
            } else {
                console.error('Error sending webhook message to Teams Channel 1.')
                console.error(response.message)
            }

            if (results[1].statusText === 'OK') {
                console.log('Posted Teams message to Channel 2.')
            } else {
                console.error('Error sending webhook message to Teams Channel 2.')
                console.error(response.message)
            }

        }
    }
}

// queue poll
setInterval(async () => await run(), pollInterval)

// initial run
await run()
