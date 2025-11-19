```shell
curl -X POST http://localhost:8787/contract \
-H "Content-Type: application/json" \
-d '{
  "wallet_address": "0x1234567890123456789012345678901234567890",
  "name": "MyTestToken",
  "chain_id": 1,
  "contract_address": "0x1f9840a85d5af5bf1d1762f925bdaddc4201f984",
  "contract_abi": "[{xxx}]"
}'
```

```shell
curl -X GET http://localhost:8787/contract/0x1234567890123456789012345678901234567890
```

```shell
curl -X PUT http://localhost:8787/contract/0x1234567890123456789012345678901234567890/1 \
-H "Content-Type: application/json" \
-d '{
  "name": "MyTestToken222",
  "contract_address": "0x1f9840a85d5af5bf1d1762f925bd11111111"
}'
```

```shell
curl -X PUT http://localhost:8787/contract/abi/0x1234567890123456789012345678901234567890/1 \
-H "Content-Type: application/json" \
-d '{
  "contract_abi": "[{yyy}]"
}'
```

```shell
curl -X DELETE http://localhost:8787/contract/0x1234567890123456789012345678901234567890/1
```
