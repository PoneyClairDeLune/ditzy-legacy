#!/bin/bash
tree -ifl libs | grep -i ".js" > libsTree.txt
echo "webjs/clientDial.js" >> libsTree.txt
exit
