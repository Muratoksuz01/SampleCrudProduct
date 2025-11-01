interface Props {
    message: string


}
function ErrorComponent({ message }: Props) {
    return (
        <>
            <p className="text-center mt-10 text-destructive font-medium">
              burası error components   {message}
            </p>
        </>
    )
}

export default ErrorComponent