use ECommerce;

db.createCollection("OrderRevisions");
db.createCollection("Products");
db.Products.createIndex({"btkey":1}, {"v":2,"key":{"btkey":1},"name":"btkey_1"});
db.Products.createIndex({"shopifyProductId":1}, {"v":2,"key":{"shopifyProductId":1},"name":"shopifyProductId_1","background":true});
db.createCollection("Orders");
db.Orders.createIndex({"shopifyOrderId":1}, {"v":2,"key":{"shopifyOrderId":1},"name":"shopifyOrderId_1","background":true});
db.Orders.createIndex({"storeDomain":1}, {"v":2,"key":{"storeDomain":1},"name":"storeDomain_1","background":true});
db.createCollection("Profiles");
