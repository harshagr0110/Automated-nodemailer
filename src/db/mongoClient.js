const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;

const dbNameFromUri = (() => {
  if (!uri) {
    return 'emailTracking';
  }

  try {
    const parsed = new URL(uri);
    return parsed.pathname && parsed.pathname !== '/' ? parsed.pathname.slice(1) : 'emailTracking';
  } catch (error) {
    return 'emailTracking';
  }
})();

let client;
let clientPromise;

function getClient() {
  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables.');
  }

  if (!clientPromise) {
    client = new MongoClient(uri, {
      maxPoolSize: 10
    });
    clientPromise = client.connect();
  }
  return clientPromise;
}

async function getTrackingCollection() {
  const connectedClient = await getClient();
  const database = connectedClient.db(dbNameFromUri);
  return database.collection('email_tracking');
}

module.exports = {
  getTrackingCollection
};
