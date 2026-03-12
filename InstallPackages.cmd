@ECHO OFF

SET PATH_SERVER="%~dp0test-fullstack-server"
SET PATH_CLIENT="%~dp0test-fullstack-client"


CD /d "%PATH_CLIENT%"
CALL npm install

CD /d "%PATH_SERVER%"
CALL npm install

PAUSE