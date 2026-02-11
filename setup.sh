#!/bin/bash


echo "Starting setup for Vision Employee Management..."

sudo apt update
sudo apt install -y wget curl pgp coreutils postgresql postgresql-contrib

echo "Installing .NET SDK..."
wget https://dot.net/v1/dotnet-install.sh -O dotnet-install.sh
chmod +x dotnet-install.sh
./dotnet-install.sh --version latest

echo "Configuring environment variables..."
if ! grep -q "DOTNET_ROOT" "$HOME/.bashrc"; then
    echo 'export DOTNET_ROOT=$HOME/.dotnet' >> "$HOME/.bashrc"
    echo 'export PATH=$PATH:$HOME/.dotnet' >> "$HOME/.bashrc"
    echo "Path added to .bashrc"
fi

export DOTNET_ROOT=$HOME/.dotnet
export PATH=$PATH:$HOME/.dotnet

