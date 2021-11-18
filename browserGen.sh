#!/bin/bash
tree -ifl libs webjs | grep -i "\.js" > libsTree.txt
#echo "webjs/clientDial.js" >> libsTree.txt
exit
