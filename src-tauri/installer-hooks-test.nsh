; Moku Test installer hooks intentionally avoid all machine-wide side effects.
; Do not terminate normal Moku/Tsunagu processes or alter shared firewall rules.

!macro NSIS_HOOK_PREINSTALL
!macroend

!macro NSIS_HOOK_POSTINSTALL
!macroend

!macro NSIS_HOOK_PREUNINSTALL
!macroend
