// AUTO-GENERATED - do not edit.
/**
 * Messages between the client and the Game Coordinator, the service behind matchmaking, items and
 * profiles. A message is its number in the game's message enum and a protobuf type declared with
 * `SharedSDK.ParseProtobufDesc`. Each game SDK extends it with calls ready to use; use the game's
 * `GCMessages` instance.
 */
declare class CGCMessages {
	/** Hears the Game Coordinator from here on, so one instance serves every script. */
	constructor()
	/**
	 * Sends the message `msgType` of the protobuf type `name`. False, and nothing sent, for a body
	 * over 64 KiB and on a host that cannot send. An answer is a message of its own: {@link on}
	 * hears it. Throws on a field the type does not have.
	 * @example
	 * GCMessages.Send(7387, "CMsgDOTAGetEventPoints", { event_id: 1, account_id: 1 })
	 */
	public Send(msgType: number, name: string, fields?: ProtobufFields): boolean
	/**
	 * Calls `listener` with every message `msgType` the Game Coordinator sends from now on, decoded
	 * as the protobuf type `name`, whoever asked for it: the game's own requests are answered here
	 * too. A lower `priority` runs earlier.
	 * @example
	 * GCMessages.on(7388, "CMsgDOTAGetEventPointsResponse", msg =>
	 * 	console.log(msg.get("total_points"))
	 * )
	 */
	public on(msgType: number, name: string, listener: (msg: RecursiveProtobuf) => void, priority?: number): this
	/** Takes off one registration of `listener`; does nothing when there is none. */
	public removeListener(msgType: number, name: string, listener: (msg: RecursiveProtobuf) => void): this
}

/**
 * The messages between the client and the Game Coordinator: any of them, by its number in
 * `EGCCitadelClientMessages` and its protobuf type, and calls for the post-game screen's commend
 * and report. Neither says whether the Game Coordinator took it: a rate limit, a closed reporting
 * window or a repeated report goes unnoticed. Use the `GCMessages` instance.
 */
declare class CDeadlockGCMessages extends CGCMessages {
	/**
	 * Commends `accountID` for their play in `matchID`, as the post-game screen does. False, and
	 * nothing sent, when either id is 0 or the type is Invalid.
	 * @example
	 * GCMessages.CommendPlayerFromMatch(
	 * 	GameRules.MatchID,
	 * 	player.AccountID,
	 * 	ECommendType.Teamwork
	 * )
	 */
	public CommendPlayerFromMatch(matchID: bigint, accountID: number, type: ECommendType): boolean
	/**
	 * Reports `accountID` for `matchID` with a reason and an optional comment, which is cut at
	 * the 4096 characters the report popup takes. False, and nothing sent, when either id is 0
	 * or the reason is None.
	 * @example
	 * GCMessages.ReportPlayerFromMatch(
	 * 	GameRules.MatchID,
	 * 	player.AccountID,
	 * 	EReportType.Griefing,
	 * 	"Fed mid on purpose"
	 * )
	 */
	public ReportPlayerFromMatch(matchID: bigint, accountID: number, type: EReportType, text?: string): boolean
}
/** The messages between the client and the Game Coordinator, the commend and the report among them. */
declare const GCMessages: CDeadlockGCMessages
