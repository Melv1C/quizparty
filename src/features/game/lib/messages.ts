import * as z from 'zod';

import { lookSchema, pickedLookSchema } from '@/features/character/lib/look';

import { answerSchema } from './answer';
import { bluffSchema } from './bluff/lies';
import { LENGTHS, MAX_NAME_LENGTH, MAX_TEXT_LENGTH } from './limits';
import { MAX_NUMBER } from './number';
import { settingsSchema } from './options/settings';
import { optionSchema } from './options/themes-and-types';
import { gestureSchema, lineSchema, reactionsSchema } from './reactions';
import { reportReasonSchema, reportSchema } from './report/reasons';
import { roundSchema, tvPlayerSchema } from './round-view';
import { WORLD_CHOICES, WORLDS } from './worlds';

const numberSchema = z.number().min(-MAX_NUMBER).max(MAX_NUMBER);

const isRemoteSchema = z.boolean().default(false);

const textSchema = z.string().trim().min(1).max(MAX_TEXT_LENGTH);

/** What a screen sends to the server. */
export const clientMessageSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('host'), secret: z.string().nullable() }),
  z.object({ type: z.literal('create') }),
  z.object({
    type: z.literal('enter'),
    code: z.string(),
    secret: z.string().nullable(),
    /** They are not in front of the TV: their screen shows the stage too */
    isRemote: isRemoteSchema,
  }),
  z.object({
    type: z.literal('join'),
    name: z.string().max(MAX_NAME_LENGTH),
    /** What they picked in an earlier game: the server draws the rest */
    look: pickedLookSchema,
    isRemote: isRemoteSchema,
  }),
  z.object({ type: z.literal('place'), isRemote: z.boolean() }),
  z.object({ type: z.literal('look'), change: pickedLookSchema }),
  z.object({ type: z.literal('world'), world: z.enum(WORLD_CHOICES) }),
  z.object({ type: z.literal('settings'), change: settingsSchema.omit({ off: true }).partial() }),
  z.object({ type: z.literal('switch'), options: z.array(optionSchema), isOn: z.boolean() }),
  z.object({ type: z.literal('start'), length: z.literal(LENGTHS) }),
  z.object({
    type: z.literal('answer'),
    answer: z.union([numberSchema, textSchema]),
  }),
  z.object({ type: z.literal('gesture'), gesture: gestureSchema }),
  z.object({ type: z.literal('line'), line: lineSchema }),
  z.object({ type: z.literal('report'), reason: reportReasonSchema }),
  z.object({ type: z.literal('accept'), answer: textSchema }),
  z.object({ type: z.literal('leave') }),
  z.object({ type: z.literal('stop') }),
  z.object({ type: z.literal('ping') }),
  z.object({ type: z.literal('pause') }),
  z.object({ type: z.literal('resume') }),
  z.object({ type: z.literal('skip') }),
  z.object({ type: z.literal('kick'), name: z.string().max(MAX_NAME_LENGTH) }),
]);

const refusalSchema = z.enum(['name-empty', 'name-taken', 'game-full']);

const refusedAnswersSchema = z.array(z.string());

const lengthsSchema = z.array(z.literal(LENGTHS));

const kickableSchema = z.array(z.string());

const takenColoursSchema = z.array(lookSchema.shape.colour);

const stageSchema = z.object({ world: z.enum(WORLDS), players: z.array(tvPlayerSchema) });

/** What the server sends to a screen: each message is all that the screen has to show. */
export const serverMessageSchema = z.discriminatedUnion('type', [
  stageSchema.extend({
    type: z.literal('tv'),
    code: z.string(),
    secret: z.string(),
    round: roundSchema.nullable(),
  }),
  z.object({ type: z.literal('pong') }),
  z.object({ type: z.literal('created'), code: z.string() }),
  z.object({ type: z.literal('unknown-game') }),
  z.object({ type: z.literal('kicked') }),
  z.object({ type: z.literal('left') }),
  z.object({
    type: z.literal('name-needed'),
    refusal: refusalSchema.nullable(),
    hasTv: z.boolean(),
  }),
  z.object({
    type: z.literal('player'),
    code: z.string(),
    hasTv: z.boolean(),
    name: z.string(),
    look: lookSchema,
    /** The colours of the others, which they cannot pick */
    takenColours: takenColoursSchema,
    isCaptain: z.boolean(),
    secret: z.string(),
    canStart: z.boolean(),
    /** For the next game */
    pickedWorld: z.enum(WORLD_CHOICES),
    /** For the next game too: null for the other players */
    settings: settingsSchema.nullable(),
    /** The ones that the settings can fill: empty for the other players */
    lengths: lengthsSchema,
    /** They joined too late for this question */
    isWaiting: z.boolean(),
    points: z.number(),
    place: z.int(),
    answer: answerSchema,
    gain: z.number(),
    /** From the reveal: a trap gives points to a player who is wrong */
    isRight: z.boolean(),
    /** During a bluff only */
    bluff: bluffSchema.nullable(),
    /** Once everyone has seen the result: not for those who joined too late for this question */
    canReact: z.boolean(),
    ...reactionsSchema.shape,
    report: reportSchema,
    /** What the captain can still accept: empty for the other players */
    refusedAnswers: refusedAnswersSchema,
    /** The names of those the captain can remove: empty for the other players */
    kickable: kickableSchema,
    round: roundSchema.nullable(),
    /** For a remote player only */
    stage: stageSchema.optional(),
  }),
]);

export type ClientMessage = z.infer<typeof clientMessageSchema>;

export type ServerMessage = z.infer<typeof serverMessageSchema>;

export type Refusal = z.infer<typeof refusalSchema>;
