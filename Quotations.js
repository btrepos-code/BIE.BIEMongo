use Quotations;

db.createCollection("Quotations");
db.Quotations.createIndex({"btCorrelationId":1}, {"v":2,"key":{"btCorrelationId":1},"name":"btCorrelationId_1","background":true});
db.Quotations.createIndex({"productData.productId":1,"quoteType":1}, {"v":2,"key":{"productData.productId":1,"quoteType":1},"name":"productId_1_quoteType_1","background":true});
db.Quotations.createIndex({"quoteType":1,"btCorrelationId":1}, {"v":2,"key":{"quoteType":1,"btCorrelationId":1},"name":"quoteType_1_btCorrelationId_1","background":true});

