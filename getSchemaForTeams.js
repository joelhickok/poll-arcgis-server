export default function getSchema({
    themeColor = '1E90FF',
    title,
    text = '',
    actionText = 'Open the Server URL',
    actionUrl
}) {
    return {
        '@context': 'https://schema.org/extensions',
        '@type': 'MessageCard',
        'themeColor': themeColor,
        'title': title,
        'text': text,
        'potentialAction': [
            {
                '@type': 'OpenUri',
                'name': actionText,
                'targets': [
                    { 'os': 'default', 'uri': actionUrl }
                ]
            }
        ]
    }

}