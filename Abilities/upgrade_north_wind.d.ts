// AUTO-GENERATED - do not edit.
/**
 * North Wind: a stream of wind out of its owner along its aim. It stays where it was blown for
 * `GetActiveDuration` seconds: whoever moves into it, friend or foe, is slower, whoever moves along
 * it faster, and enemy bullets in it can be blown away.
 */
declare class upgrade_north_wind extends ConeItem {
	/** How far the wind blows, with the spirit bonus the data scales it by. */
	public get Radius(): number
	/** How many degrees off its owner's aim the wind blows: half of what its data opens it to. */
	public get HalfAngle(): number
}
