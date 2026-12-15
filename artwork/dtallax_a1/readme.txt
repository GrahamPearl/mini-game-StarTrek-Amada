**************************************************************************************************
* Original Model: Solid Snake
* Ship Textures: Solid Snake
* Model Conversion: Pepperman
* ODF, Build Button, and Wireframe: Cabal (frostmourn4)
* Version 1.0
**************************************************************************************************

Setup Instructions:
=======================================================================
1.  Download file
=======================================================================

Download file, virus check and extract files to a known location other than the Armada directory.

=======================================================================
2. Copy files
=======================================================================

Copy the *.ODF to your Armada addon directory
	C:\Program Files\Activision\Star Trek - Armada\addon

Copy the *.SOD to your Armada SOD directory
	C:\Program Files\Activision\Star Trek - Armada\SOD

Copy the graphics files (*.tga) to your Armada Textures\Rgb Directory
	C:\Program Files\Activision\Star Trek - Armada\Textures\RGB

=======================================================================
3. Mod the gui_global.spr to add build buttons and wireframes
=======================================================================

Open the gui_global.spr in your Armada Sprite directory
	C:\Program Files\Activision\Star Trek - Armada\Sprites

Add the following lines to the bottom of the gui_global.spr:

# D'tallax build button
@reference=64
@tmaterial=default
b_dtallax	bgdtallax	0	0	64	64

# D'tallax wireframe
@reference=128
@tmaterial=additive
dtallaxw1	wfdtallax	40	0	40	40
dtallaxw2	wfdtallax	0	40	40	40
dtallaxw3	wfdtallax	40	40	40	40
dtallaxw4	wfdtallax	80	0	40	40
dtallaxw5	wfdtallax	0	0	40	40

=======================================================================
4. Mod the shipyard files and make it buildable by the shipyard
=======================================================================

Open the Romulan shipyard odf file (e.g., ryard2.odf) and insert a new builditem 
under the construction parameters:

// Construction Parameters
buildItemX = "dtallax"

Where X is the next available number in the sequence.

=======================================================================
5. Mod the appropriate Techfile files
=======================================================================

Open an appropriate techtree file (e.g., tech1.tt is for standard tech mode) and add the following lines. 

   dtallax.odf 0

=======================================================================
6. Have fun with the new D'tallax Class Warbird
=======================================================================

I hope you enjoy this addition to ST Armada.  Have fun.

=======================================================================
7. Contact Info
=======================================================================

Feel free to drop me a line and let me know what you thought of the addon.

   Cabal - frostmourne4@yahoo.com

=======================================================================
8. Legal
=======================================================================

This material is not made or supported by Activision or MAD DOC Software. This material 
is freeware and may not be used for commercial purposes!  By installing this addon, you 
(the user) agree to and assume all risks of said addon.  As a result, I take no
responsibility for any damages that may occur to your game, mod or hardware.

Star Trek and related marks are trademarks of Paramount Pictures. Activision is a 
registered trademark of Activision, Inc.  All rights reserved.  All other trademarks
and trade names are the properties of their respective owners.


