// HELLO — minimal Chaprola program that demonstrates QUERY + PRINT.
// PARAM.user_id — required. Scopes the read to one user's notes.
// Output: one line per note, "<date>|<text>".

OPEN PRIMARY "notes"

QUERY notes INTO mine WHERE user_id EQ PARAM.user_id ORDER BY created DESC

LET rec = 1

100 READ mine rec
    IF EOF GOTO 200
    PRINT mine.created + "|" + mine.text
    LET rec = rec + 1
    GOTO 100

200 // Done.
