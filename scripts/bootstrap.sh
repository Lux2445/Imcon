# install dependencies
pnpm i


# link all the packages
cd ./packages

cd ./server
npm i
cd ../

cd ./mobile
echo "MOBILE: INSTALLING"
npm i

# run compilation
cd ../../
./node_modules/typescript/bin/tsc -b
