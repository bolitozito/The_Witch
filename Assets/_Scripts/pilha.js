#pragma strict

var distance : float = 2;
var safeDistance : float = 4;
var beamAngle : float = 25;
var rechargeSeconds : float = 60;
var message : String = "Aperte E para pegar a pilha";
var pickupSound : AudioClip;

private var player : Transform;
private var battery : flashLight;
private var pileLight : Light;
private var near : boolean = false;
private var textStyle : GUIStyle;

function Start()
{
	player = GameObject.Find("First Person Controller").transform;
	battery = GameObject.Find("FlashLight").GetComponent(flashLight);
	pileLight = GetComponentInChildren(Light);
}

function Update()
{
	var offset : Vector3 = player.position - transform.position;
	offset.y = 0;
	near = offset.magnitude <= distance;

	var lit : boolean = false;
	var lamp : Light = battery.flashlightLightSource;
	if(lamp != null && battery.lightOn)
	{
		var toPile : Vector3 = transform.position - lamp.transform.position;
		lit = toPile.magnitude <= lamp.range && Vector3.Angle(lamp.transform.forward, toPile) <= beamAngle;
	}
	pileLight.enabled = lit || offset.magnitude <= safeDistance;

	if(near && Input.GetKeyDown(KeyCode.E))
	{
		battery.Recharge(rechargeSeconds);
		AudioSource.PlayClipAtPoint(pickupSound, transform.position);
		Destroy(gameObject);
	}
}

function OnGUI()
{
	if(near)
	{
		if(textStyle == null)
		{
			textStyle = new GUIStyle(GUI.skin.label);
			textStyle.fontSize = 26;
			textStyle.fontStyle = FontStyle.Bold;
			textStyle.alignment = TextAnchor.MiddleCenter;
			textStyle.normal.textColor = Color.white;
		}

		var tamanho : Vector2 = textStyle.CalcSize(new GUIContent(message));
		var largura : float = tamanho.x + 40;
		var altura : float = tamanho.y + 20;
		var area : Rect = new Rect(Screen.width / 2 - largura / 2, Screen.height - 110, largura, altura);
		var corAntiga : Color = GUI.backgroundColor;
		GUI.backgroundColor = Color.black;
		GUI.Box(area, "");
		GUI.Label(area, message, textStyle);
		GUI.backgroundColor = corAntiga;
	}
}