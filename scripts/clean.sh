currentDir=${PWD}
declare -a projectDirs=(
  "./packages/mobile"
  "./packages/server"
  "./packages/web"
)

if [ "$1" = "--hard" ] || [ "$1" = "hard" ]; then
  echo "Removing root node_modules..."
  rm -rf package-lock.json
  rm -rf node_modules
  rm -rf pnpm-lock.yaml
  rm -rf .pnp.cjs
fi

echo "Removing typescript build files..."
if [ "$1" = "--hard" ]; then
  echo "Removing node_modules as well..."
fi

for dir in "${projectDirs[@]}"
do
  echo "> $dir"
  cd "$dir" || exit 0

  rm -rf _
  rm -rf dist
  rm -rf build
  rm -rf tsconfig.tsbuildinfo
  if [ "$1" = "--hard" ] || [ "$1" = "hard" ]; then
    rm -rf node_modules
    rm -rf package-lock.json

    if [ "$dir" = "./packages/mobile" ]; then
      echo "  Removing IOS Pods"
      rm -rf ./ios/Pods
      rm -rf ./ios/Podfile.lock
    fi
  fi

  cd "$currentDir" || exit 0
done

echo "Done!"
