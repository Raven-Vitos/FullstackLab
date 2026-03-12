@ECHO OFF

CHCP 65001 >NUL

ECHO Starting the server
ECHO.

CD test-fullstack-server
node server.js