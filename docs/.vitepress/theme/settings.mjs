export function settings(platform, store, transport, policy = 'deny') {
  if (!['deny', 'allow'].includes(policy)) throw new RangeError('Unknown login policy')
  const login = 'login:\n  database-failure-policy: ' + policy + '\n'
  const network = platform !== 'single'
  const variables = {}
  function env(key, hint) {
    variables[key] = hint
    return '"${' + key + '}"'
  }
  let database = 'database:\n  type: ' + store
  if (store === 'sqlite') {
    database += '\n  file: ' + (network ? env('TB_SQLITE_FILE', '/srv/minecraft/shared/titanbans.db') : 'data/titanbans.db')
  } else if (store === 'mongodb') {
    database += '\n  uri: ' + env('TB_MONGO_URI', 'mongodb://db.example.org:27017/?replicaSet=rs0') + '\n  name: titanbans'
  } else {
    const port = store === 'mysql' ? 3306 : 5432
    database += '\n  uri: ' + env('TB_DB_URI', 'jdbc:' + store + '://db.example.org:' + port + '/titanbans')
      + '\n  username: ' + env('TB_DB_USER') + '\n  password: ' + env('TB_DB_PASSWORD')
  }
  let shared = 'network-id: main\n' + database + '\n'
  if (network) {
    shared += 'messaging:\n  type: ' + transport + '\n'
    if (transport !== 'plugin-message') {
      const uri = transport === 'redis' ? env('TB_REDIS_URI', 'redis://db.example.org:6379') : env('TB_RABBITMQ_URI', 'amqp://db.example.org')
      shared += '  ' + transport + ':\n    uri: ' + uri + '\n    reconnect-delay: 5s\n'
    }
  }
  shared += 'workers:\n  storage: 2\n'
  const host = `timing:
  expiry-interval: 30s
commands:
  shortcuts: [ban, banip, mute, kick, warn, unban, unbanip, unmute, lookup, history, case]
`
  const chat = `chat:
  apply-chat-restrictions: true
  apply-command-restrictions: true
  command-channels:
    msg: private
    tell: private
    w: private
    reply: private
`
  const files = {}
  if (network) files['node.yml'] = shared + login + host
  files['server.yml'] = network ? 'mode: network\n' + shared + chat
    : 'mode: standalone\n' + shared + login + host + chat
  return { variables, files }
}
