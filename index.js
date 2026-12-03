import 'dotenv/config';
import { Client, GatewayIntentBits, Events, ChannelType } from 'discord.js';
import OpenAI from 'openai';

const ai = new OpenAI();
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ]
});

const tools = [
    {
        type: 'function', function: {
            name: 'create_channel',
            description: 'Create a text channel',
            parameters: {
                type: 'object',
                properties: { name: { type: 'string' } },
                required: ['name']
            }
        }
    },
    {
        type: 'function', function: {
            name: 'create_role',
            description: 'Create a role',
            parameters: {
                type: 'object',
                properties: { name: { type: 'string' } },
                required: ['name']
            }
        }
    },
];

const actions = {
    create_channel: (g, a) => g.channels.create({ name: a.name, type: ChannelType.GuildText }),
    create_role: (g, a) => g.roles.create({ name: a.name }),
};

const history = [{ role: 'system', content: 'You help set up a Discord server. Use the tools.' }];

client.on(Events.MessageCreate, async (msg) => {
    if (msg.author.bot || msg.author.id !== process.env.OWNER_ID) return;
    history.push({ role: 'user', content: msg.content });

    const res = await ai.chat.completions.create({
        model: 'gpt-5-nano',
        messages: history,
        tools,
    });
    const m = res.choices[0].message;
    history.push(m);

    for (const call of m.tool_calls ?? []) {
        const args = JSON.parse(call.function.arguments);
        await actions[call.function.name](msg.guild, args);
        history.push({ role: 'tool', tool_call_id: call.id, content: 'done' });
    }
    if (m.content) msg.reply(m.content);
});

client.login(process.env.DISCORD_TOKEN);