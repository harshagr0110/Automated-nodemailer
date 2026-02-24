const { getTrackingCollection } = require('../db/mongoClient');

async function markEmailOpened(trackingId) {
  const collection = await getTrackingCollection();
  await collection.updateOne(
    { trackingId },
    {
      $inc: { openCount: 1 },
      $set: {
        opened: true,
        lastOpened: new Date(),
        updatedAt: new Date()
      }
    }
  );
}

module.exports = {
  markEmailOpened
};
