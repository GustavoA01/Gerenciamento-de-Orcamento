import { BottomSheetModal, BottomSheetModalProps, BottomSheetView } from "@gorhom/bottom-sheet"
import { useCallback, useMemo } from "react"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { CustomBackdrop } from "../CustomBackDrop"

type BottomSheetFilterProps = BottomSheetModalProps & {
  ref: React.Ref<BottomSheetModal>
  onClose: () => void
  customSnapPoints?: string[]
  children: React.ReactNode
}

export const CustomBottomSheet = ({ ref, onClose, children, customSnapPoints, ...rest }: BottomSheetFilterProps) => {
  const snapPoints = useMemo(() => customSnapPoints || ["70%", "94.5%"], [customSnapPoints])
  const { bottom: safeAreaBottom } = useSafeAreaInsets()

  const renderBackdrop = useCallback(
    (props: any) => <CustomBackdrop {...props} onPress={onClose} />,
    [onClose]
  )

  return (
    <BottomSheetModal
      index={1}
      ref={ref}
      snapPoints={snapPoints}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      {...rest}
    >
      <BottomSheetView style={{ padding: safeAreaBottom }}>
        {children}
      </BottomSheetView>
    </BottomSheetModal>
  )
}
