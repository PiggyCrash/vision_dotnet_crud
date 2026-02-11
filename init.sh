#!/bin/bash
export DOTNET_ROOT=$HOME/.dotnet
export PATH=$PATH:$HOME/.dotnet
$HOME/.dotnet/dotnet new webapi -n VisionApi --use-controllers --output .
