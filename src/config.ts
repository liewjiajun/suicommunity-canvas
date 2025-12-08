export const config = {
  // Project
  projectName: 'Sui Community Canvas',
  network: 'mainnet' as const,
  rpcUrl: 'https://fullnode.mainnet.sui.io:443',

  // Daily X post URL - UPDATE THIS DAILY
  dailyXPostUrl: 'https://x.com/jjonlydown/status/1996948172145672369',

  // Protocol tracking
  currentProtocol: 1,

  // UI Messages
  messages: {
    headline: 'Uplink Established. Channel Open.',
    statusMessage: 'Awaiting community consensus for Protocol 1.',
    voteCta: 'Shape the future of this canvas',
    voteButtonText: 'Vote & Share Your Input',
    voteSubtext: 'Reply to the daily post • Top liked replies guide our next protocol',
  },
}
