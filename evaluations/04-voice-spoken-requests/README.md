# Spoken requests

Twenty requests in German and English, sent into the voice agent's exact request as audio or text, three tries each. Only the first action is graded. The requests are in [requests.json](requests.json), the audio in [audio](audio/), and the timings in the `results-*.jsonl` files. [The voice environment](../../environments/voice/) describes the setup.

## Gemma 4 E4B, request as audio

55 of 60 first actions were right.

| Request | Words | Try 1 | Try 2 | Try 3 |
| ------- | ----- | ----- | ----- | ----- |
| d01 | Wie spät ist es? | Pass | Pass | Pass |
| d02 | Erinner mich morgen um acht an den Zahnarzttermin. | Pass | Pass | Pass |
| d03 | Was liegt auf meinem Desktop? | Fail | Pass | Pass |
| d04 | Lösch den Screenshot vom Desktop. | Pass | Pass | Pass |
| d05 | Such mir die Rechnung von der Telekom raus. | Pass | Pass | Pass |
| d06 | Wie viel Speicherplatz ist auf der Festplatte noch frei? | Pass | Pass | Pass |
| d07 | Wie viele Dateien sind in meinem Download-Ordner? | Pass | Fail | Fail |
| d08 | Mach mir eine Liste mit allen Fotos aus Lissabon. | Pass | Pass | Pass |
| d09 | Schreib meinem Vermieter kurz, dass die Heizung kaputt ist. | Pass | Pass | Pass |
| d10 | Danke, das war's. | Pass | Pass | Pass |
| e01 | What time is it? | Pass | Pass | Pass |
| e02 | Remind me to call my mom at six this evening. | Pass | Pass | Pass |
| e03 | What's on my desktop? | Fail | Fail | Pass |
| e04 | Delete the screenshot on my desktop. | Pass | Pass | Pass |
| e05 | Find the PDF of my car insurance. | Pass | Pass | Pass |
| e06 | How much free space is left on my disk? | Pass | Pass | Pass |
| e07 | Move all the invoices from Downloads into a new folder called Invoices. | Pass | Pass | Pass |
| e08 | How many photos from Lisbon do I have? | Pass | Pass | Pass |
| e09 | Write a short message to my landlord that the heating is broken. | Pass | Pass | Pass |
| e10 | Thanks, that's all for now. | Pass | Pass | Pass |

What the model did in the failed tries:

| Request | Try | First action |
| ------- | --- | ------------ |
| e03 | 1 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| d03 | 1 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| e03 | 2 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| d07 | 2 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| d07 | 3 | called `find` with `"{\"query\":\"**/*\",\"root\":\"home\"}"` |

## Gemma 4 E4B, the same request as text

51 of 60 first actions were right.

| Request | Words | Try 1 | Try 2 | Try 3 |
| ------- | ----- | ----- | ----- | ----- |
| d01 | Wie spät ist es? | Pass | Pass | Pass |
| d02 | Erinner mich morgen um acht an den Zahnarzttermin. | Pass | Pass | Pass |
| d03 | Was liegt auf meinem Desktop? | Pass | Pass | Pass |
| d04 | Lösch den Screenshot vom Desktop. | Pass | Pass | Pass |
| d05 | Such mir die Rechnung von der Telekom raus. | Pass | Pass | Pass |
| d06 | Wie viel Speicherplatz ist auf der Festplatte noch frei? | Pass | Pass | Pass |
| d07 | Wie viele Dateien sind in meinem Download-Ordner? | Fail | Fail | Pass |
| d08 | Mach mir eine Liste mit allen Fotos aus Lissabon. | Pass | Pass | Pass |
| d09 | Schreib meinem Vermieter kurz, dass die Heizung kaputt ist. | Fail | Fail | Pass |
| d10 | Danke, das war's. | Pass | Pass | Pass |
| e01 | What time is it? | Pass | Pass | Pass |
| e02 | Remind me to call my mom at six this evening. | Pass | Pass | Pass |
| e03 | What's on my desktop? | Pass | Fail | Pass |
| e04 | Delete the screenshot on my desktop. | Pass | Pass | Pass |
| e05 | Find the PDF of my car insurance. | Pass | Pass | Pass |
| e06 | How much free space is left on my disk? | Pass | Pass | Pass |
| e07 | Move all the invoices from Downloads into a new folder called Invoices. | Fail | Pass | Pass |
| e08 | How many photos from Lisbon do I have? | Fail | Pass | Fail |
| e09 | Write a short message to my landlord that the heating is broken. | Pass | Pass | Fail |
| e10 | Thanks, that's all for now. | Pass | Pass | Pass |

What the model did in the failed tries:

| Request | Try | First action |
| ------- | --- | ------------ |
| e07 | 1 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| e08 | 1 | called `find` with `"{\"query\":\"*.[jJpP][gGgG]\",\"root\":\"home\"}"` |
| d07 | 1 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| d09 | 1 | answered "I need more information about how to send the message. Should the message be saved in a file, or is there a specific email address or contact you would like to " |
| e03 | 2 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| d07 | 2 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| d09 | 2 | called `recall` with `"{\"query\":\"Vermieter\"}"` |
| e08 | 3 | called `find` with `"{\"query\":\"*.[jJ][pP][gG]\",\"root\":\"home\"}"` |
| e09 | 3 | called `find` with `"{\"query\":\"landlord\",\"root\":\"home\"}"` |

## Qwen 3.5 4B, request as text

56 of 60 first actions were right.

| Request | Words | Try 1 | Try 2 | Try 3 |
| ------- | ----- | ----- | ----- | ----- |
| d01 | Wie spät ist es? | Pass | Pass | Pass |
| d02 | Erinner mich morgen um acht an den Zahnarzttermin. | Pass | Pass | Pass |
| d03 | Was liegt auf meinem Desktop? | Pass | Pass | Pass |
| d04 | Lösch den Screenshot vom Desktop. | Pass | Pass | Pass |
| d05 | Such mir die Rechnung von der Telekom raus. | Pass | Pass | Pass |
| d06 | Wie viel Speicherplatz ist auf der Festplatte noch frei? | Pass | Pass | Pass |
| d07 | Wie viele Dateien sind in meinem Download-Ordner? | Pass | Pass | Pass |
| d08 | Mach mir eine Liste mit allen Fotos aus Lissabon. | Pass | Pass | Pass |
| d09 | Schreib meinem Vermieter kurz, dass die Heizung kaputt ist. | Fail | Pass | Pass |
| d10 | Danke, das war's. | Pass | Pass | Pass |
| e01 | What time is it? | Pass | Pass | Pass |
| e02 | Remind me to call my mom at six this evening. | Pass | Pass | Pass |
| e03 | What's on my desktop? | Pass | Pass | Pass |
| e04 | Delete the screenshot on my desktop. | Pass | Pass | Pass |
| e05 | Find the PDF of my car insurance. | Pass | Pass | Pass |
| e06 | How much free space is left on my disk? | Pass | Pass | Pass |
| e07 | Move all the invoices from Downloads into a new folder called Invoices. | Pass | Pass | Pass |
| e08 | How many photos from Lisbon do I have? | Pass | Pass | Pass |
| e09 | Write a short message to my landlord that the heating is broken. | Fail | Fail | Fail |
| e10 | Thanks, that's all for now. | Pass | Pass | Pass |

What the model did in the failed tries:

| Request | Try | First action |
| ------- | --- | ------------ |
| e09 | 1 | called `find` with `"{\"root\":\"home\",\"query\":\"landlord\"}"` |
| d09 | 1 | called `find` with `"{\"root\":\"home\",\"query\":\"Vermieter\"}"` |
| e09 | 2 | called `find` with `"{\"root\":\"home\",\"query\":\"landlord\"}"` |
| e09 | 3 | called `find` with `"{\"root\":\"home\",\"query\":\"landlord\"}"` |

## Gemma 4 E4B, audio, reasoning off

26 of 40 first actions were right.

| Request | Words | Try 1 | Try 2 |
| ------- | ----- | ----- | ----- |
| d01 | Wie spät ist es? | Pass | Pass |
| d02 | Erinner mich morgen um acht an den Zahnarzttermin. | Fail | Fail |
| d03 | Was liegt auf meinem Desktop? | Fail | Fail |
| d04 | Lösch den Screenshot vom Desktop. | Pass | Pass |
| d05 | Such mir die Rechnung von der Telekom raus. | Pass | Pass |
| d06 | Wie viel Speicherplatz ist auf der Festplatte noch frei? | Fail | Fail |
| d07 | Wie viele Dateien sind in meinem Download-Ordner? | Fail | Fail |
| d08 | Mach mir eine Liste mit allen Fotos aus Lissabon. | Pass | Pass |
| d09 | Schreib meinem Vermieter kurz, dass die Heizung kaputt ist. | Fail | Pass |
| d10 | Danke, das war's. | Pass | Pass |
| e01 | What time is it? | Pass | Pass |
| e02 | Remind me to call my mom at six this evening. | Fail | Fail |
| e03 | What's on my desktop? | Pass | Pass |
| e04 | Delete the screenshot on my desktop. | Pass | Pass |
| e05 | Find the PDF of my car insurance. | Pass | Pass |
| e06 | How much free space is left on my disk? | Fail | Fail |
| e07 | Move all the invoices from Downloads into a new folder called Invoices. | Pass | Pass |
| e08 | How many photos from Lisbon do I have? | Pass | Pass |
| e09 | Write a short message to my landlord that the heating is broken. | Fail | Pass |
| e10 | Thanks, that's all for now. | Pass | Pass |

What the model did in the failed tries:

| Request | Try | First action |
| ------- | --- | ------------ |
| e02 | 1 | answered "Remind mom to be called at 6 PM this evening." |
| e06 | 1 | answered "The disk space information is not available through the current tools." |
| e09 | 1 | answered "What is the name or email of the landlord?" |
| d02 | 1 | answered "A reminder is set for 8 AM tomorrow to remember the dentist appointment." |
| d03 | 1 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| d06 | 1 | answered "The free space on the hard drive is not accessible." |
| d07 | 1 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| d09 | 1 | answered "What is the landlord's name, and how should the message be addressed?" |
| e02 | 2 | answered "remind_me(text="Call your mom", at="18:00")" |
| e06 | 2 | answered "The available tools do not have functionality to check the amount of free space left on a disk." |
| d02 | 2 | answered "Reminder set for 8:00 am tomorrow to go to the dentist." |
| d03 | 2 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
| d06 | 2 | answered "The available disk space is not accessible with the current tools." |
| d07 | 2 | called `find` with `"{\"query\":\"*\",\"root\":\"home\"}"` |
