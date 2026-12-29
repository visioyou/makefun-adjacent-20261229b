import f from'fs'
let[n]=f.readdirSync('/input')
f.writeFileSync(`/output/${n.slice(0,-2)}out`,`${f.readFileSync('/input/'+n)}`.replace(/(.)(.)/gu,'$2$1'))